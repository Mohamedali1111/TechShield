module.exports = {
  title: "What Are Cybersecurity Principles?",
  intro:
    "In the interconnected digital world, cybersecurity principles serve as the foundation for protecting information systems from threats. These core principles guide the development, implementation, and management of security strategies across organizations. This module explores key concepts such as confidentiality, integrity, availability (the CIA triad), and other essential principles like least privilege, defense in depth, and accountability. Understanding these principles is crucial for individuals and organizations aiming to create robust security frameworks.",
  sections: [
    {
      title: "The CIA Triad: The Core of Cybersecurity",
      content:
        "The CIA triad—Confidentiality, Integrity, and Availability—is the cornerstone of cybersecurity. These three principles ensure that sensitive information remains protected from unauthorized access, alterations, and downtime. This section delves into how each component contributes to a secure system and why balancing them is critical for effective security management.",
      examples: [
        {
          title: "Confidentiality in Practice",
          description:
            "Encryption methods like AES-256 help maintain confidentiality by making data unreadable to unauthorized users. For example, secure messaging apps use end-to-end encryption to prevent eavesdropping."
        },
        {
          title: "Ensuring Data Integrity",
          description:
            "Checksum algorithms, like MD5 or SHA-256, verify data integrity by detecting unauthorized changes. This is commonly used in software downloads to ensure files haven’t been tampered with."
        },
        {
          title: "Maximizing Availability",
          description:
            "Organizations use redundant systems, backup power supplies, and disaster recovery plans to maintain availability. For example, cloud services often deploy data across multiple servers to prevent downtime."
        }
      ],
      resources: [
        {
          title: "The CIA Triad Explained (NIST)",
          link: "https://csrc.nist.gov/glossary/term/cia_triad"
        },
        {
          title: "Understanding the CIA Triad in Cybersecurity (TechTarget)",
          link: "https://www.techtarget.com/whatis/definition/Confidentiality-integrity-and-availability-CIA"
        }
      ]
    },
    {
      title: "Principle of Least Privilege (PoLP)",
      content:
        "The Principle of Least Privilege ensures that users and systems only have the minimum access required to perform their functions. This reduces the risk of accidental or malicious data breaches by limiting exposure. This section explores best practices for implementing PoLP in both enterprise and personal security settings.",
      examples: [
        {
          title: "Role-Based Access Control (RBAC)",
          description:
            "In corporate environments, RBAC assigns permissions based on job roles. For example, a marketing employee wouldn't have access to financial systems, minimizing potential security risks."
        },
        {
          title: "Application Sandboxing",
          description:
            "Apps are often sandboxed to limit their access to system resources. For example, mobile apps are restricted from accessing sensitive data without explicit permissions, reducing vulnerabilities."
        }
      ],
      resources: [
        {
          title: "Principle of Least Privilege (OWASP)",
          link: "https://owasp.org/www-community/Least_Privilege"
        },
        {
          title: "Implementing Least Privilege in Cybersecurity (CSO Online)",
          link: "https://www.csoonline.com/article/571817/what-is-the-principle-of-least-privilege-and-why-is-it-important.html"
        }
      ]
    },
    {
      title: "Defense in Depth: Layered Security Approach",
      content:
        "Defense in Depth (DiD) is a cybersecurity strategy that employs multiple layers of security controls to protect data. Even if one layer fails, others provide ongoing protection. This section covers how DiD applies to network security, endpoint security, and physical security, ensuring comprehensive risk mitigation.",
      examples: [
        {
          title: "Network Security Layers",
          description:
            "A company may use firewalls, intrusion detection systems (IDS), and VPNs to create layered defenses. Even if an attacker bypasses the firewall, the IDS can detect suspicious activity and trigger alerts."
        },
        {
          title: "Personal Defense in Depth",
          description:
            "For individuals, combining antivirus software, strong passwords, two-factor authentication, and regular updates provides multiple security layers against cyber threats."
        }
      ],
      resources: [
        {
          title: "Defense in Depth Strategy (CISA)",
          link: "https://www.cisa.gov/cybersecurity-best-practices/defense-depth"
        },
        {
          title: "Understanding Defense in Depth (TechTarget)",
          link: "https://www.techtarget.com/searchsecurity/definition/defense-in-depth"
        }
      ]
    },
    {
      title: "Accountability and Security Policies",
      content:
        "Accountability in cybersecurity ensures that actions can be traced to responsible individuals. This is achieved through proper logging, monitoring, and clear security policies. In this section, we discuss how audit trails, access logs, and compliance standards play a crucial role in holding users and systems accountable.",
      examples: [
        {
          title: "Audit Trails for Incident Response",
          description:
            "Organizations use audit trails to track user activities. For example, financial institutions log transactions to detect and investigate fraudulent activities quickly."
        },
        {
          title: "Security Policies in Action",
          description:
            "Companies implement security policies like acceptable use policies (AUP) to set clear guidelines on handling sensitive data. These policies help ensure compliance with industry regulations such as GDPR or HIPAA."
        }
      ],
      resources: [
        {
          title: "Importance of Security Policies (ISACA)",
          link: "https://www.isaca.org/resources/news-and-trends/isaca-now-blog/2020/security-policies-the-foundation-of-cybersecurity"
        },
        {
          title: "Cybersecurity Accountability (NIST SP 800-53)",
          link: "https://csrc.nist.gov/pubs/sp/800-53/rev5/final"
        }
      ]
    }
  ],
  xpReward: "+50 XP"
};