using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.DTOs
{
    public class RatingDto
    {
        public int Id { get; set; }
        public int PropertyId { get; set; }
        public int ClientId { get; set; }
        public int Score { get; set; }
        public string? Comment { get; set; }
        public DateTime CreatedAt { get; set; }
        public ClientDto? Client { get; set; }
        public PropertyDto? Property { get; set; }
    }
}
