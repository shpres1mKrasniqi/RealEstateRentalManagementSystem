using R.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Entities
{
    public class Contract
    {
        public int Id { get; set; }

        public int ClientId { get; set; }   

        public int OwnerId { get; set; }

        public int ApplicationId { get; set; }  

        public int PropertyId { get; set; }

        public string Description { get; set; } 

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

       public ContractStatus Status { get; set; } = ContractStatus.Pending;

        public Application Application { get; set; }    

        public Owner Owner { get; set; }

        public Client Client { get; set; }

        public string OwnerSignature { get; set; }  
        public string ClientSignature { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;  

        public ICollection<Payment> Payments { get; set; }


    }
}
