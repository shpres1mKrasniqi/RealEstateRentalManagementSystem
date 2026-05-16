using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IRoleRepositry
    {
        Task<bool> ExistsAsync(int roleId);
        Task<Role> GetByIdAsync(int id);
        Task<Role> GetByNameAsync(string name);
    }
}
