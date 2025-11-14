using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Entities;
using R.Infrastructure.ADbContext;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }


        [HttpPost("register")]

        public async Task<IActionResult> Register(UserDto dto)
        {
            try
            {
                var user = await _authService.RegisterAsync(dto);

                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();
                return Ok(user);
            }
            catch (Exception ex)
            {
                return BadRequest(ex);
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            try
            {
                var (accessToken, refreshToken, user) = await _authService.LoginAsync(dto);
                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();

                SetCookies(accessToken, refreshToken, user);
                return Ok(new { role = user.Role?.Name, userId = user.Id, name = user.Name });
            }
            catch (Exception ex)
            {
                return Unauthorized(ex.Message);
            }
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> Refresh()
        {
            var token = Request.Cookies["refreshToken"];
            if (token == null) return Unauthorized("No refreshToken");

            try
            {
                var (accessToken, refreshToken, user) = await _authService.RefreshTokenAsync(token);
                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();
                SetCookies(accessToken, refreshToken, user);
                return Ok(new { role = user.Role?.Name, userId = user.Id, name = user.Name });
            }
            catch (Exception ex)
            {
                return Unauthorized(ex.Message);
            }
        }

        private void SetCookies(string accessToken, RefreshToken refreshToken, User user)
        {
            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = false,
                SameSite = SameSiteMode.Lax,
                Expires = DateTime.UtcNow.AddMinutes(15)
            };

            Response.Cookies.Append("accessToken", accessToken, cookieOptions);
            Response.Cookies.Append("refreshToken", refreshToken.Token, new CookieOptions
            {
                HttpOnly = true,
                Secure = false,
                SameSite = SameSiteMode.Lax,
                Expires = refreshToken.Expires
            });

            Response.Cookies.Append("role", user.Role?.Name ?? "User", cookieOptions);
        }

    }
}
