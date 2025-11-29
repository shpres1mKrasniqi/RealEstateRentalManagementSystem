using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using R.Domain.Enums;

namespace R.Domain.Entities
{
    public class Application
    {
        [Key]
        public int Id { get; set; }

        public int PropertyId { get; set; }
        public int ClientId { get; set; }

        public ApplicationStatus Status { get; set; } = ApplicationStatus.Pending;
        public DateTime ApplicationDate { get; set; } = DateTime.UtcNow;

        // Navigation properties
        [ForeignKey("PropertyId")]
        public Property Property { get; set; }

        [ForeignKey("ClientId")]
        public Client Client { get; set; }

        public ICollection<Contract> Contracts { get; set; }    
    }
}
