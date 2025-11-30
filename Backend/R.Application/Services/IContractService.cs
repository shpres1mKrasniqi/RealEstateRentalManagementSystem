using R.Application.DTOs;
using R.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Diagnostics.Contracts;
using System.Text;

namespace R.Application.Services
{
    public interface IContractService
    {
        Task<ContractDto> CreateContractAsync(int ownerId, CreateContractDto dto);
        Task<ContractDto> GetContractByIdAsync(int id);

        Task<IEnumerable<ContractDto>> GetClientContractsAsync(int clientId); 
        
        Task<IEnumerable<ContractDto>> GetOwnerContractsAsync(int ownerId);

        Task UpdateContractAsync(int id, ContractStatus status);

        Task SignContractAsync(int contractId, int clientId);

      
    }
} 
