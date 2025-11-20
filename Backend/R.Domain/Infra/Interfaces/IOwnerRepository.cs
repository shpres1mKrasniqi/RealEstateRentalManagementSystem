using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IOwnerRepository
    {
        Task AddAsync(Owner owner);
    }
}
