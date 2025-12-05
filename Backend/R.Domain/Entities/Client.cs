using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Entities
{
    public class Client
    {
        public int ClientId { get; set; }
        public int UserId { get; set; }

        public string Profession { get; set; }

        public User User { get; set; }

        public ICollection<Contract> Contracts { get; set; }

        public ICollection<Rating> Ratings { get; set; }
    }
}
