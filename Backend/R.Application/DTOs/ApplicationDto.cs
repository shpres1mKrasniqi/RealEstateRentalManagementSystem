using System;
using R.Domain.Enums;

namespace R.Application.DTOs
{
    public class ApplicationDto
    {
        public int Id { get; set; }
        public int PropertyId { get; set; }
        public string PropertyTitle { get; set; } // Extra info for display
        public int ClientId { get; set; }
        public string ClientName { get; set; } // Extra info for display
        public string ApplicationStatus { get; set; }
        public DateTime ApplicationDate { get; set; }
    }
}
