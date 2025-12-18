using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using R.Application.DTOs;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using R.Infrastructure.ApDbContext;
using System.Security.Claims;

namespace R.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepo;
        private readonly IRoleRepositry _roleRepo;
        private readonly IRefreshTokenRepositry _refreshRepo;
        private readonly ITokenService _tokenService;
        private readonly IOwnerRepository _ownerRepository;
        private readonly IClientRepository _clientRepository;
        private readonly AppDbContext _context;

        public AuthService(
            IUserRepository userRepo,
            IRoleRepositry roleRepo,
            IRefreshTokenRepositry refreshRepo,
            ITokenService tokenService,
            IOwnerRepository ownerRepository,
            IClientRepository clientRepository,
            AppDbContext context)
        {
            _userRepo = userRepo;
            _roleRepo = roleRepo;
            _refreshRepo = refreshRepo;
            _tokenService = tokenService;
            _ownerRepository = ownerRepository;
            _clientRepository = clientRepository;
            _context = context;
        }

 
        public async Task<UserResponseDto> RegisterOwnerAsync(RegisterOwnerDto dto)
        {
            return await RegisterUserAsync(dto.Name, dto.Email, dto.Password, 2, dto.Company, null);
        }


        public async Task<UserResponseDto> RegisterClientAsync(RegisterClientDto dto)
        {
            return await RegisterUserAsync(dto.Name, dto.Email, dto.Password, 3, null, dto.Profession);
        }

        private async Task<UserResponseDto> RegisterUserAsync(string name, string email, string password, int roleId, string company, string profession)
        {
            if (!await _roleRepo.ExistsAsync(roleId))
                throw new Exception("Invalid Role!");

            if (await _userRepo.EmailExistsAsync(email))
                throw new Exception("Email already exists!");

            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(password);

            var user = new User
            {
                Name = name,
                Email = email,
                Password = hashedPassword,
                RoleId = roleId
            };

            await _userRepo.AddAsync(user);

            await _context.SaveChangesAsync();

            if (roleId == 2)
            {
                var owner = new Owner
                {
                    UserId = user.Id,
                    Company = company
                };
                await _ownerRepository.AddAsync(owner);
            }
            else if (roleId == 3)
            {
                var client = new Client
                {
                    UserId = user.Id,
                    Profession = profession
                };
                await _clientRepository.AddAsync(client);
            }

            await _context.SaveChangesAsync();

            return new UserResponseDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                RoleId = user.RoleId
            };
        }


        public async Task<UserResponseDto> RegisterAsync(UserDto dto)
        {
            return await RegisterUserAsync(dto.Name, dto.Email, dto.Password, dto.RoleId, dto.Company, dto.Profession);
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

        public async Task LogoutAsync(string refreshToken)
        {
            var storedToken = await _refreshRepo.GetByTokenAsync(refreshToken);

            if (storedToken != null)
            {
                storedToken.IsRevoked = true;
                await _refreshRepo.UpdateAsync(storedToken);
            }
        }

        public async Task<User> GetCurrentUserAsync(HttpContext httpContext)
        {
            var userIdClaim = httpContext.User.FindFirst(ClaimTypes.NameIdentifier);
            if (userIdClaim == null)
                throw new Exception("User not authenticated");

            var userId = int.Parse(userIdClaim.Value);
            var user = await _context.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Id == userId);

            return user;
        }

    }
}