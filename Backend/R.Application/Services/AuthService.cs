using R.Application.DTOs;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.Services
{
    public class AuthService : IAuthService
    {

        private readonly IUserRepository _userRepo;
        private readonly IRoleRepositry _roleRepo;
        private readonly IRefreshTokenRepositry _refreshRepo;
        private readonly ITokenService _tokenService;

        public AuthService(IUserRepository userRepo, IRoleRepositry roleRepo, IRefreshTokenRepositry refreshRepo, ITokenService tokenService)
        {
            _userRepo = userRepo;
            _roleRepo = roleRepo;
            _refreshRepo = refreshRepo;
            _tokenService = tokenService;
        }

        public async Task<UserResponseDto> RegisterAsync(UserDto dto)
        {
            if (!await _roleRepo.ExistsAsync(dto.RoleId))
                throw new Exception("Invalid Role!");

            if (await _userRepo.EmailExistsAsync(dto.Email))
                throw new Exception("Email already Exists!");

            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(dto.Password);

            var user = new User
            {
                Name = dto.Name,
                Email = dto.Email,
                Password = hashedPassword,
                RoleId = dto.RoleId
            };

            await _userRepo.AddAsync(user);

            return new UserResponseDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                RoleId = user.RoleId
            };
        }

        public async Task<(string accessToken, RefreshToken refreshToken, User user)> LoginAsync(LoginDto dto)
        {
            var user = await _userRepo.GetByEmailAsync(dto.Email);

            if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.Password))
            {
                throw new Exception("Invalid credentials");
            }

            var accessToken = _tokenService.GenerateAccessToken(user);
            var refreshToken = _tokenService.GenerateRefreshToken();
            refreshToken.UserId = user.Id;

            await _refreshRepo.AddAsync(refreshToken);

            return (accessToken, refreshToken, user);

        }

        public async Task<(string accessToken, RefreshToken refreshToken, User user)> RefreshTokenAsync(string token)
        {
            var storedToken = await _refreshRepo.GetByTokenAsync(token);
            if (storedToken == null || storedToken.IsRevoked || storedToken.Expires < DateTime.UtcNow)
            {
                throw new Exception("Invalid refresh token");
            }

            storedToken.IsRevoked = true;
            await _refreshRepo.UpdateAsync(storedToken);

            var newAccessToken = _tokenService.GenerateAccessToken(storedToken.User);
            var newRefreshToken = _tokenService.GenerateRefreshToken();
            newRefreshToken.UserId = storedToken.User.Id;

            await _refreshRepo.AddAsync(newRefreshToken);

            return (newAccessToken, newRefreshToken, storedToken.User);
        }
    }
}

