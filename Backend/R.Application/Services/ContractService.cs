using R.Application.DTOs;
using R.Domain.Entities;
using R.Domain.Enums;
using R.Domain.Infra.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace R.Application.Services
{
    public class ContractService : IContractService
    {
        private readonly IContractRepository _contractRepository;
        private readonly IApplicationRepository _applicationRepository;
        private readonly IClientRepository _clientRepository;
        private readonly IOwnerRepository _ownerRepository;

        public ContractService(
            IContractRepository contractRepository,
            IApplicationRepository applicationRepository,
            IClientRepository clientRepository,
            IOwnerRepository ownerRepository)
        {
            _contractRepository = contractRepository;
            _applicationRepository = applicationRepository;
            _clientRepository = clientRepository;
            _ownerRepository = ownerRepository;
        }

        public async Task<ContractDto> CreateContractAsync(int ownerId, CreateContractDto dto)
        {
      
            var application = await _applicationRepository.GetByIdAsync(dto.ApplicationId);
            if (application == null)
            {
                throw new Exception("Aplikimi nuk u gjet");
            }

          
            if (application.Property.OwnerId != ownerId)
            {
                throw new Exception("Nuk jeni i autorizuar");
            }


            if (application.Status != ApplicationStatus.Accepted)
            {
                throw new Exception("Vetem aplikimet e pranuara mund te kontraktohen");
            }


            var exists = await _contractRepository.ExistsForApplicationAsync(dto.ApplicationId);
            if (exists)
            {
                throw new Exception("Kontrata tashme ekziston per kete aplikim");
            }

         
            var contract = new Contract
            {
                ClientId = application.ClientId,
                OwnerId = ownerId,
                ApplicationId = dto.ApplicationId,
                PropertyId = application.PropertyId,
                Description = dto.Description,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                Status = ContractStatus.Active,
                CreatedAt = DateTime.UtcNow
            };

            var createdContract = await _contractRepository.AddAsync(contract);

            
            return await MapToDtoAsync(createdContract);
        }

        public async Task<ContractDto> GetContractByIdAsync(int id)
        {
            var contract = await _contractRepository.GetByIdAsync(id);
            if (contract == null)
            {
                throw new Exception("Kontrata nuk u gjet");
            }

            return await MapToDtoAsync(contract);
        }

        public async Task<IEnumerable<ContractDto>> GetClientContractsAsync(int clientId)
        {
            var contracts = await _contractRepository.GetByClientIdAsync(clientId);
            var contractDtos = new List<ContractDto>();

            foreach (var contract in contracts)
            {
                contractDtos.Add(await MapToDtoAsync(contract));
            }

            return contractDtos;
        }

        public async Task<IEnumerable<ContractDto>> GetOwnerContractsAsync(int ownerId)
        {
            var contracts = await _contractRepository.GetByOwnerIdAsync(ownerId);
            var contractDtos = new List<ContractDto>();

            foreach (var contract in contracts)
            {
                contractDtos.Add(await MapToDtoAsync(contract));
            }

            return contractDtos;
        }

        public async Task UpdateContractAsync(int id, ContractStatus status)
        {
            var contract = await _contractRepository.GetByIdAsync(id);
            if (contract == null)
            {
                throw new Exception("Kontrata nuk u gjet!");
            }

            contract.Status = status;
            await _contractRepository.UpdateAsync(contract);
        }

        private async Task<ContractDto> MapToDtoAsync(Contract contract)
        {
        
            if (contract.Application == null)
            {
                contract.Application = await _applicationRepository.GetByIdAsync(contract.ApplicationId);
            }

            var client = await _clientRepository.GetByUserIdAsync(contract.Application?.Client?.User?.Id ?? contract.ClientId);
            var owner = await _ownerRepository.GetByUserIdAsync(contract.Application?.Property?.Owner?.User?.Id ?? contract.OwnerId);

            var clientName = contract.Application?.Client?.User?.Name ?? client?.User?.Name ?? "Unknown";
            var ownerName = contract.Application?.Property?.Owner?.User?.Name ?? owner?.User?.Name ?? "Unknown";

            return new ContractDto
            {
                Id = contract.Id,
                ClientId = contract.ClientId,
                ClientName = clientName,
                ClientEmail = contract.Application?.Client?.User?.Email ?? client?.User?.Email ?? "N/A",
                ClientProfession = client?.Profession ?? "N/A",
                OwnerId = contract.OwnerId,
                OwnerName = ownerName,
                OwnerEmail = contract.Application?.Property?.Owner?.User?.Email ?? owner?.User?.Email ?? "N/A",
                OwnerCompany = owner?.Company ?? "N/A",
                ApplicationId = contract.ApplicationId,
                PropertyId = contract.PropertyId,
                PropertyTitle = contract.Application?.Property?.Title ?? "N/A",
                PropertyAddress = contract.Application?.Property?.Address ?? "N/A",
                PropertyDescription = contract.Application?.Property?.Description ?? "N/A",
                PropertyPrice = contract.Application?.Property?.Price ?? 0,
                Description = contract.Description,
                StartDate = contract.StartDate,
                EndDate = contract.EndDate,
                ContractStatus = contract.Status.ToString(),
                CreatedAt = contract.CreatedAt,
                ContractNumber = $"CT-{contract.Id:00000}"
            };
        }
    }
}