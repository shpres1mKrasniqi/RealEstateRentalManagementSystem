using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.DTOs
{
    public class OwnerApplicationDto
    {
        public int Id { get; set; }
        public string PropertyTitle { get; set; }
        public string ClientName { get; set; }
        public DateTime ApplicationDate { get; set; }
        public string Status { get; set; }
    }

}
