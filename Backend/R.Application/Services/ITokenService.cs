using R.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.Services
{
    public interface ITokenService
    {

        string GenerateAccessToken(User user);

        RefreshToken GenerateRefreshToken();
    }
}
