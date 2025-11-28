using R.Application.DTOs;
using R.Domain.Enums;
using R.Domain.Infra.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ApplicationEntity = R.Domain.Entities.Application;

namespace R.Application.Services
{
    public class ApplicationService : IApplicationService
    {
        private readonly IApplicationRepository _applicationRepository;
        private readonly IPropertyRepository _propertyRepository;

        public ApplicationService(IApplicationRepository applicationRepository, IPropertyRepository propertyRepository)
        {
            _applicationRepository = applicationRepository;
            _propertyRepository = propertyRepository;
        }

        public async Task<ApplicationDto> CreateApplicationAsync(int clientId, CreateApplicationDto dto)
        {
            var property = await _propertyRepository.GetPropertyByIdAsync(dto.PropertyId);
            if (property == null)
            {
                throw new Exception("Property not found");
            }

            var exists = await _applicationRepository.ExistsAsync(dto.PropertyId, clientId);
            if (exists)
            {
                throw new Exception("You have already applied for this property");
            }

            var application = new ApplicationEntity
            {
                PropertyId = dto.PropertyId,
                ClientId = clientId,
                Status = ApplicationStatus.Pending,
                ApplicationDate = DateTime.UtcNow
            };

            var createdApp = await _applicationRepository.AddAsync(application);

            // Fetch again to include navigation properties if needed, or just map manually
            // For simplicity, we can return a basic DTO or fetch fully
            // Let's just return what we have, but we need Property Title for DTO.
            // Since we fetched property earlier, we can use it.

            return new ApplicationDto
            {
                Id = createdApp.Id,
                PropertyId = createdApp.PropertyId,
                PropertyTitle = property.Title,
                ClientId = createdApp.ClientId,
                ClientName = "", // We don't have client name here easily without fetching client. 
                                 // But usually the client knows their own name. 
                                 // For the return value of Create, maybe it's fine to be empty or we fetch client.
                ApplicationStatus = createdApp.Status.ToString(),
                ApplicationDate = createdApp.ApplicationDate
            };
        }

        public async Task<IEnumerable<ApplicationDto>> GetClientApplicationsAsync(int clientId)
        {
            var applications = await _applicationRepository.GetByClientIdAsync(clientId);
            return applications.Select(a => new ApplicationDto
            {
                Id = a.Id,
                PropertyId = a.PropertyId,
                PropertyTitle = a.Property.Title,
                ClientId = a.ClientId,
                ClientName = a.Client.User.Name, // Assuming Client has User included
                ApplicationStatus = a.Status.ToString(),
                ApplicationDate = a.ApplicationDate
            });
        }

        public async Task<IEnumerable<ApplicationDto>> GetOwnerApplicationsAsync(int ownerId)
        {
            var applications = await _applicationRepository.GetByOwnerIdAsync(ownerId);
            return applications.Select(a => new ApplicationDto
            {
                Id = a.Id,
                PropertyId = a.PropertyId,
                PropertyTitle = a.Property.Title,
                ClientId = a.ClientId,
                ClientName = a.Client.User.Name,
                ApplicationStatus = a.Status.ToString(),
                ApplicationDate = a.ApplicationDate
            });
        }

        public async Task UpdateApplicationStatusAsync(int ownerId, int applicationId, UpdateApplicationStatusDto dto)
        {
            var application = await _applicationRepository.GetByIdAsync(applicationId);
            if (application == null)
            {
                throw new Exception("Application not found");
            }

            if (application.Property.OwnerId != ownerId)
            {
                throw new Exception("You are not authorized to manage this application");
            }

            application.Status = dto.Status;
            await _applicationRepository.UpdateAsync(application);
        }
    }
}
