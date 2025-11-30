using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IOwnerRepository
    {
        Task AddAsync(Owner owner);
        Task<Owner> GetByUserIdAsync(int userId);
        Task<IEnumerable<Owner>> GetAllOwnersAsync();
        Task<Owner> GetByIdAsync(int ownerId);
    }
}
