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

        [HttpGet("my-properties")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> GetMyProperties()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null)
            {
                return BadRequest("User is not registered as an owner.");
            }

             var properties = await _propertyService.GetPropertiesByOwnerIdAsync(owner.OwnerId);
             return Ok(properties);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> UpdateProperty(int id, [FromForm] R.API.Models.CreatePropertyRequest request)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null)
            {
                return BadRequest("User is not registered as an owner.");
            }

            var existingProperty = await _propertyService.GetPropertyByIdAsync(id);
            if (existingProperty == null)
            {
                return NotFound();
            }

            if (existingProperty.OwnerId != owner.OwnerId)
            {
                return Unauthorized("You can only update your own properties.");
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

            var updateDto = new CreatePropertyDto
            {
                Title = request.Title,
                Description = request.Description,
                Address = request.Address,
                Price = request.Price,
                OwnerId = owner.OwnerId,
                ImageUrl = imageUrl
            };

            await _propertyService.UpdatePropertyAsync(id, updateDto);
            return Ok(await _propertyService.GetPropertyByIdAsync(id));
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Owner")]
        public async Task<IActionResult> DeleteProperty(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var owner = await _ownerRepository.GetByUserIdAsync(userId);

            if (owner == null)
            {
                return BadRequest("User is not registered as an owner.");
            }

            var existingProperty = await _propertyService.GetPropertyByIdAsync(id);
            if (existingProperty == null)
            {
                return NotFound();
            }

            if (existingProperty.OwnerId != owner.OwnerId)
            {
                return Unauthorized("You can only delete your own properties.");
            }

            await _propertyService.DeletePropertyAsync(id);
            return NoContent();
        }

        [HttpGet]
        public async Task<IActionResult> GetAllProperties([FromQuery] int? ownerId, [FromQuery] bool? isActive)
        {
            var properties = await _propertyService.GetAllPropertiesAsync(ownerId, isActive);
            return Ok(properties);
        }
    }
}
