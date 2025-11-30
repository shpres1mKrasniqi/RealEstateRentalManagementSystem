using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IClientRepository
    {
        Task AddAsync(Client client);
        Task<Client?> GetByUserIdAsync(int userId);
        Task<Client> GetByIdAsync(int clientId);
    }
}
