using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using R.Application.DTOs;
using R.Application.Services;
using R.Domain.Infra.Interfaces;
using System.Security.Claims;

namespace R.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PropertyController : ControllerBase
    {
        private readonly IPropertyService _propertyService;
        private readonly IOwnerRepository _ownerRepository;

        public PropertyController(IPropertyService propertyService, IOwnerRepository ownerRepository)
        {
            _propertyService = propertyService;
            _ownerRepository = ownerRepository;
        }

        [HttpPost]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> CreateProperty([FromForm] R.API.Models.CreatePropertyRequest request)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null)
            {
                return BadRequest("User is not registered as an owner.");
            }

            string? imageUrl = null;
            if (request.Image != null)
            {
                var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                if (!Directory.Exists(uploadsFolder))
                {
                    Directory.CreateDirectory(uploadsFolder);
                }

                var uniqueFileName = Guid.NewGuid().ToString() + "_" + request.Image.FileName;
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var fileStream = new FileStream(filePath, FileMode.Create))
                {
                    await request.Image.CopyToAsync(fileStream);
                }

                imageUrl = $"/images/{uniqueFileName}";
            }

            var createPropertyDto = new CreatePropertyDto
            {
                Title = request.Title,
                Description = request.Description,
                Address = request.Address,
                Price = request.Price,
                OwnerId = owner.OwnerId,
                ImageUrl = imageUrl
            };

            var property = await _propertyService.CreatePropertyAsync(createPropertyDto);
            return Ok(property);
        }

        [HttpGet("my-properties/{ownerId}")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> GetMyProperties(int ownerId)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null || owner.OwnerId != ownerId)
            {
                return Unauthorized("You can only view your own properties.");
            }

             var properties = await _propertyService.GetPropertiesByOwnerIdAsync(ownerId);
             return Ok(properties);
        }

        [HttpGet]
        public async Task<IActionResult> GetAllProperties([FromQuery] int? ownerId, [FromQuery] bool? isActive)
        {
            var properties = await _propertyService.GetAllPropertiesAsync(ownerId, isActive);
            return Ok(properties);
        }
    }
}
