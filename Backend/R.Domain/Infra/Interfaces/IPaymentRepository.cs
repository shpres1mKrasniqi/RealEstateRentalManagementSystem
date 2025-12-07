using R.Domain.Entities;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace R.Domain.Infra.Interfaces
{
    public interface IPaymentRepository
    {
        Task<Payment> CreatePaymentAsync(Payment payment);
        Task<Payment> GetPaymentByIdAsync(int id);
        Task<IEnumerable<Payment>> GetPaymentsByContractIdAsync(int contractId);
        Task<IEnumerable<Payment>> GetPendingPaymentsByClientIdAsync(int clientId);
        Task UpdatePaymentAsync(Payment payment);
    }
}
