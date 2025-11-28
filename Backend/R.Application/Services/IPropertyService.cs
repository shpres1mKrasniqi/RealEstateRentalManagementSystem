using R.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace R.Application.Services
{
    public interface IPropertyService
    {
        Task<PropertyDto> CreatePropertyAsync(CreatePropertyDto createPropertyDto);
        Task<IEnumerable<PropertyDto>> GetPropertiesByOwnerIdAsync(int ownerId);
        Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync(int? ownerId = null, bool? isActive = null);
        Task<PropertyDto?> GetPropertyByIdAsync(int id);
        Task UpdatePropertyAsync(int id, CreatePropertyDto propertyDto);
        Task DeletePropertyAsync(int id);
    }
}
