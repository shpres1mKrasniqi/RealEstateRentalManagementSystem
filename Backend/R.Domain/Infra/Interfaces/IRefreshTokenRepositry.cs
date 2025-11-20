using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Infra.Interfaces
{
    public interface IRefreshTokenRepositry
    {
        Task AddAsync(RefreshToken token);
        Task<RefreshToken> GetByTokenAsync(string token);

        Task UpdateAsync(RefreshToken token);
    }
}
 