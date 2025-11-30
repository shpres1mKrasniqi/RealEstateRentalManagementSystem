using R.Domain.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace R.Domain.Infra.Interfaces
{
    public interface IApplicationRepository
    {
        Task<Application> AddAsync(Application application);
        Task<Application?> GetByIdAsync(int id);
        Task<IEnumerable<Application>> GetByClientIdAsync(int clientId);
        Task<IEnumerable<Application>> GetByOwnerIdAsync(int ownerId);
        Task UpdateAsync(Application application);
        Task<bool> ExistsAsync(int propertyId, int clientId);
        Task<IEnumerable<Application>> GetAcceptedByOwnerId(int ownerId);

    }
}
