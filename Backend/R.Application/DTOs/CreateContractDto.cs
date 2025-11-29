using System;
using System.Collections.Generic;
using System.Text;

namespace R.Application.DTOs
{
    public class CreateContractDto
    {
        public int ApplicationId { get; set; }
        public string Description { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
    }
}
