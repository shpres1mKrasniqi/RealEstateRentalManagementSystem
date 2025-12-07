using R.Application.DTOs;
using R.Domain.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace R.Application.Services
{
    public interface IPaymentService
    {
        Task<PaymentDto> CreatePaymentRequestAsync(CreatePaymentDto dto, int ownerId);
        Task<PaymentDto> PayAsync(int id, int clientId);
        Task<IEnumerable<PaymentDto>> GetPaymentsByContractAsync(int contractId);
        Task<IEnumerable<PaymentDto>> GetPendingPaymentsForClientAsync(int clientId);
    }
}
