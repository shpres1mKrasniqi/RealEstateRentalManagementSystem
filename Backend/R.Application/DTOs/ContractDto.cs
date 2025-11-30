using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.DTOs
{
    public class ContractDto
    {
        public int Id { get; set; }
        public int ClientId { get; set; }
        public string ClientName { get; set; }
        public string ClientEmail { get; set; }
        public string ClientProfession { get; set; }
        public int OwnerId { get; set; }
        public string OwnerName { get; set; }
        public string OwnerEmail { get; set; }
        public string OwnerCompany { get; set; }
        public int ApplicationId { get; set; }
        public int PropertyId { get; set; }
        public string PropertyTitle { get; set; }
        public string PropertyAddress { get; set; }
        public string PropertyDescription { get; set; }
        public decimal PropertyPrice { get; set; }
        public string Description { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string ContractStatus { get; set; }
        public DateTime CreatedAt { get; set; }
        public string ContractNumber { get; set; }

        public string OwnerSignature { get; set; }

        public string ClientSignature { get; set; }
    }
}
