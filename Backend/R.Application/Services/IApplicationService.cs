using R.Application.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace R.Application.Services
{
    public interface IApplicationService
    {
        Task<ApplicationDto> CreateApplicationAsync(int clientId, CreateApplicationDto dto);
        Task<IEnumerable<ApplicationDto>> GetClientApplicationsAsync(int clientId);
        Task<IEnumerable<ApplicationDto>> GetOwnerApplicationsAsync(int ownerId);
        Task UpdateApplicationStatusAsync(int ownerId, int applicationId, UpdateApplicationStatusDto dto);
    }
}
