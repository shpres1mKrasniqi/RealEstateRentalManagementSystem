using Microsoft.AspNetCore.Http;
using R.Application.DTOs;
using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.Services
{
    public interface IAuthService
    {
    
        Task<UserResponseDto> RegisterOwnerAsync(RegisterOwnerDto dto);
        Task<UserResponseDto> RegisterClientAsync(RegisterClientDto dto);

    
        Task<UserResponseDto> RegisterAsync(UserDto dto);

        Task<(string accessToken, RefreshToken refreshToken, User user)> LoginAsync(LoginDto dto);
        Task<(string accessToken, RefreshToken refreshToken, User user)> RefreshTokenAsync(string token);

        Task LogoutAsync(string refreshToken);
        Task<User> GetCurrentUserAsync(HttpContext httpContext);
    }
}