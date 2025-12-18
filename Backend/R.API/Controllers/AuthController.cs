using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Entities;
using R.Infrastructure.ApDbContext;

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

        [HttpPost("register/owner")]
        public async Task<IActionResult> RegisterOwner(RegisterOwnerDto dto)
        {
            try
            {
                var user = await _authService.RegisterOwnerAsync(dto);
                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();

                return Ok(new
                {
                    message = "Owner registered successfully",
                    User = user
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

        [HttpPost("register/client")]
        public async Task<IActionResult> RegisterClient(RegisterClientDto dto)
        {
            try
            {
                var user = await _authService.RegisterClientAsync(dto);
                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();

                return Ok(new
                {
                    message = "Client registered successfully",
                    User = user
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
            }
        }

    
        [HttpPost("register")]
        public async Task<IActionResult> Register(UserDto dto)
        {
            try
            {
                var user = await _authService.RegisterAsync(dto);
                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();

                return Ok(new
                {
                    message = "User registered successfully",
                    User = user
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new { error = ex.Message });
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
                return Ok(new
                {
                    role = user.Role?.Name,
                    userId = user.Id,
                    name = user.Name,
                    message = "Login successful"
                });
            }
            catch (Exception ex)
            {
                return Unauthorized(new { error = ex.Message });
            }
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> Refresh()
        {
            var token = Request.Cookies["refreshToken"];
            if (string.IsNullOrEmpty(token))
                return Unauthorized(new { error = "No refresh token provided" });

            try
            {
                var (accessToken, refreshToken, user) = await _authService.RefreshTokenAsync(token);
                await HttpContext.RequestServices.GetRequiredService<AppDbContext>().SaveChangesAsync();

                SetCookies(accessToken, refreshToken, user);
                return Ok(new
                {
                    role = user.Role?.Name,
                    userId = user.Id,
                    name = user.Name
                });
            }
            catch (Exception ex)
            {
                return Unauthorized(new { error = ex.Message });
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

        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            var refreshToken = Request.Cookies["refreshToken"];
            await _authService.LogoutAsync(refreshToken);

           
            Response.Cookies.Delete("accessToken");
            Response.Cookies.Delete("refreshToken");
            Response.Cookies.Delete("role");

            return Ok(new { message = "Logged out successfully" });
        }


        [HttpGet("check")]
        public IActionResult CheckAuth()
        {
            var access = Request.Cookies["accessToken"];
            if (string.IsNullOrEmpty(access))
                return Unauthorized();

            return Ok(new { message = "Authenticated" });
        }

        [HttpGet("me")]
        public async Task<IActionResult> GetCurrentUser()
        {
            try
            {
                var user = await _authService.GetCurrentUserAsync(HttpContext);
                if (user == null)
                    return Unauthorized(new { error = "User not found" });

                return Ok(new
                {
                    id = user.Id,
                    name = user.Name,
                    email = user.Email,
                    role = user.Role?.Name
                });
            }
            catch (Exception ex)
            {
                return Unauthorized(new { error = ex.Message });
            }
        }

    }
}