using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IContractRepository
    {
        Task<Contract> AddAsync(Contract contract);
        Task<Contract> GetByIdAsync(int id);

        Task<IEnumerable<Contract>> GetByClientIdAsync(int clientId);

        Task<IEnumerable<Contract>> GetByOwnerIdAsync(int ownerId);

        Task UpdateAsync(Contract contract);

        Task<bool> ExistsForApplicationAsync(int applicationId);


    }
}
