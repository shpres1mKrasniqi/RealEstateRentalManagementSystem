using R.Domain.Enums;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace R.Domain.Entities
{
    public class Payment
    {
        public int Id { get; set; }

        public int ContractId { get; set; }
        
        [ForeignKey("ContractId")]
        public Contract Contract { get; set; }

        public decimal Amount { get; set; }

        public string Description { get; set; }

        public PaymentStatus Status { get; set; } = PaymentStatus.Pending;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? PaidAt { get; set; }
    }
}
