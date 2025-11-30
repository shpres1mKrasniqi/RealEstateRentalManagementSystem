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

            var owner = await _ownerRepository.GetByIdAsync(ownerId);
            if (owner == null)
                throw new Exception("Pronari nuk u gjet");

            var contract = new Contract
            {
                ClientId = application.ClientId,
                OwnerId = owner.OwnerId,
                ApplicationId = dto.ApplicationId,
                PropertyId = application.PropertyId,
                Description = dto.Description,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                Status = ContractStatus.Active,
                CreatedAt = DateTime.UtcNow,
                OwnerSignature = owner.User.Name,
                ClientSignature = "" // VENDOS SI STRING BOSH NË VEND TË NULL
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

            var client = await _clientRepository.GetByIdAsync(contract.ClientId); 
            var owner = await _ownerRepository.GetByIdAsync(contract.OwnerId); 

            var clientName = client?.User?.Name ?? contract.Application?.Client?.User?.Name ?? "Unknown";
            var ownerName = owner?.User?.Name ?? contract.Application?.Property?.Owner?.User?.Name ?? "Unknown";

            return new ContractDto
            {
                Id = contract.Id,
                ClientId = contract.ClientId,
                ClientName = clientName,
                ClientEmail = client?.User?.Email ?? contract.Application?.Client?.User?.Email ?? "N/A",
                ClientProfession = client?.Profession ?? "N/A",
                OwnerId = contract.OwnerId,
                OwnerName = ownerName,
                OwnerEmail = owner?.User?.Email ?? contract.Application?.Property?.Owner?.User?.Email ?? "N/A",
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
                ContractNumber = $"CT-{contract.Id:00000}",
                OwnerSignature = contract.OwnerSignature,
                ClientSignature = contract.ClientSignature
            };
        }
        public async Task SignContractAsync(int contractId, int clientId)
        {
            var contract = await _contractRepository.GetByIdAsync(contractId);
            if (contract == null) throw new Exception("Kontrata nuk u gjet");

            if (contract.ClientId != clientId)
                throw new Exception("Nuk jeni klienti i kësaj kontrate");

            var client = await _clientRepository.GetByIdAsync(clientId);

            contract.ClientSignature = client.User.Name;
            contract.Status = ContractStatus.Active;

            await _contractRepository.UpdateAsync(contract);
        }

    }
}