using R.Application.DTOs;
using R.Domain.Entities;
using R.Domain.Enums;
using R.Domain.Infra.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace R.Application.Services
{
    public class PaymentService : IPaymentService
    {
        private readonly IPaymentRepository _paymentRepository;
        private readonly IContractRepository _contractRepository;
        private readonly IPropertyRepository _propertyRepository;

        public PaymentService(
            IPaymentRepository paymentRepository,
            IContractRepository contractRepository,
            IPropertyRepository propertyRepository)
        {
            _paymentRepository = paymentRepository;
            _contractRepository = contractRepository;
            _propertyRepository = propertyRepository;
        }

        public async Task<PaymentDto> CreatePaymentRequestAsync(CreatePaymentDto dto, int ownerId)
        {
            var contract = await _contractRepository.GetByIdAsync(dto.ContractId);
            if (contract == null)
                throw new Exception("Contract not found.");

            var property = await _propertyRepository.GetPropertyByIdAsync(contract.PropertyId);
            if (property == null || property.OwnerId != ownerId)
                throw new Exception("Unauthorized: You are not the owner of this property.");

            var payment = new Payment
            {
                ContractId = dto.ContractId,
                Amount = dto.Amount,
                Description = dto.Description,
                Status = PaymentStatus.Pending,
                CreatedAt = DateTime.UtcNow
            };

            var createdPayment = await _paymentRepository.CreatePaymentAsync(payment);
            return MapToDto(createdPayment);
        }

        public async Task<PaymentDto> PayAsync(int id, int clientId)
        {
            var payment = await _paymentRepository.GetPaymentByIdAsync(id);
            if (payment == null)
                throw new Exception("Payment not found.");

            if (payment.Status == PaymentStatus.Paid)
                throw new Exception("Payment is already paid.");

            // Verify client is the one defined in the contract
            // Note: If payment.Contract is null, we can't verify. 
            // In Repository GetPaymentByIdAsync includes Contract, so it should start as non-null.
            if (payment.Contract != null && payment.Contract.ClientId != clientId)
                throw new Exception("Unauthorized: This payment does not belong to you.");

            payment.Status = PaymentStatus.Paid;
            payment.PaidAt = DateTime.UtcNow;

            await _paymentRepository.UpdatePaymentAsync(payment);
            return MapToDto(payment);
        }

        public async Task<IEnumerable<PaymentDto>> GetPaymentsByContractAsync(int contractId)
        {
             var payments = await _paymentRepository.GetPaymentsByContractIdAsync(contractId);
             return payments.Select(MapToDto);
        }

        public async Task<IEnumerable<PaymentDto>> GetPendingPaymentsForClientAsync(int clientId)
        {
            var payments = await _paymentRepository.GetPendingPaymentsByClientIdAsync(clientId);
            return payments.Select(MapToDto);
        }

        private PaymentDto MapToDto(Payment payment)
        {
            return new PaymentDto
            {
                Id = payment.Id,
                ContractId = payment.ContractId,
                Amount = payment.Amount,
                Description = payment.Description,
                Status = payment.Status,
                CreatedAt = payment.CreatedAt,
                PaidAt = payment.PaidAt
            };
        }
    }
}
