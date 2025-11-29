using System;
using System.Collections.Generic;
using System.Text;

namespace R.Domain.Entities
{
    public class Owner
    {
        public int OwnerId { get; set; }
        public int UserId { get; set; }

        public string Company { get; set; }

        public User User { get; set; }

        public ICollection<Contract> Contracts { get; set; }
    }
}
