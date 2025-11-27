using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace R.Domain.Infra.Interfaces
{
    public interface IPropertyRepository
    {
        Task<Property> CreatePropertyAsync(Property property);
        Task<IEnumerable<Property>> GetPropertiesByOwnerIdAsync(int ownerId);
        Task<IEnumerable<Property>> GetAllPropertiesAsync(int? ownerId = null, bool? isActive = null);
        Task<Property?> GetPropertyByIdAsync(int id);
        Task UpdatePropertyAsync(Property property);
        Task DeletePropertyAsync(int id);
    }
}
