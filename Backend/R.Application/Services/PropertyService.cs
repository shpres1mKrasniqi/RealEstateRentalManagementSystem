using R.Application.DTOs;
using R.Domain.Entities;
using R.Domain.Infra.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace R.Application.Services
{
    public class PropertyService : IPropertyService
    {
        private readonly IPropertyRepository _propertyRepository;

        public PropertyService(IPropertyRepository propertyRepository)
        {
            _propertyRepository = propertyRepository;
        }

        public async Task<PropertyDto> CreatePropertyAsync(CreatePropertyDto createPropertyDto)
        {
            var property = new Property
            {
                Title = createPropertyDto.Title,
                Description = createPropertyDto.Description,
                Address = createPropertyDto.Address,
                Price = createPropertyDto.Price,
                OwnerId = createPropertyDto.OwnerId,
                ImageUrl = createPropertyDto.ImageUrl
            };

            var createdProperty = await _propertyRepository.CreatePropertyAsync(property);

            return MapToDto(createdProperty);
        }

        public async Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync(int? ownerId = null, bool? isActive = null)
        {
            var properties = await _propertyRepository.GetAllPropertiesAsync(ownerId, isActive);
            return properties.Select(MapToDto);
        }

        public async Task<IEnumerable<PropertyDto>> GetPropertiesByOwnerIdAsync(int ownerId)
        {
            var properties = await _propertyRepository.GetPropertiesByOwnerIdAsync(ownerId);
            return properties.Select(MapToDto);
        }

        public async Task<PropertyDto?> GetPropertyByIdAsync(int id)
        {
            var property = await _propertyRepository.GetPropertyByIdAsync(id);
            return property == null ? null : MapToDto(property);
        }

        public async Task UpdatePropertyAsync(int id, CreatePropertyDto propertyDto)
        {
            var existingProperty = await _propertyRepository.GetPropertyByIdAsync(id);
            if (existingProperty == null)
            {
                throw new KeyNotFoundException($"Property with ID {id} not found.");
            }

            existingProperty.Title = propertyDto.Title;
            existingProperty.Description = propertyDto.Description;
            existingProperty.Address = propertyDto.Address;
            existingProperty.Price = propertyDto.Price;
            // Only update image if a new one is provided (handled by controller logic passing it in DTO)
            if (!string.IsNullOrEmpty(propertyDto.ImageUrl))
            {
                existingProperty.ImageUrl = propertyDto.ImageUrl;
            }

            await _propertyRepository.UpdatePropertyAsync(existingProperty);
        }

        public async Task DeletePropertyAsync(int id)
        {
            await _propertyRepository.DeletePropertyAsync(id);
        }

        private PropertyDto MapToDto(Property property)
        {

            var averageRating = 0.0;
            var totalReviews = 0;
            return new PropertyDto
            {
                Id = property.Id,
                Title = property.Title,
                Description = property.Description,
                Address = property.Address,
                Price = property.Price,
                OwnerId = property.OwnerId,
                IsActive = property.IsActive,
                ImageUrl = property.ImageUrl,
                CreatedAt = property.CreatedAt,
                AverageRating = averageRating,
                TotalReviews = totalReviews,
                Owner = property.Owner != null ? new OwnerDto 
                { 
                    OwnerId = property.Owner.OwnerId, 
                    Company = property.Owner.Company 
                } : null
            };
        }
        

    }
}
