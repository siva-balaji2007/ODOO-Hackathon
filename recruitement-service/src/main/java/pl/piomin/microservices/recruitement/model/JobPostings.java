package pl.piomin.microservices.recruitement.model;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "job-postings")
public class JobPostings {

    @Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private int id;

	@Column(name = "minSalary")
	private int minSalary;

	@Column(name = "maxSalary")
	private int maxSalary;

	@Column(name = "applicationStatus")
	private ApplicantStatus applicationStatus;
	
	@Column(name = "jobDescription")
	private String jobDescription;

	@Column(name = "noOfOpenings")
	private String noOfOpenings;

	@Column(name = "contractType")
	private String contractType;

	@Column(name = "contractPeriod")
	private int contractPeriod;

	public JobPostings() {}

	public JobPostings(int id, int minSalary,int maxSalary, ApplicantStatus status,String jobDescription,String noOfOpenings,String contractType,int contractPeriod) {
        this.id = id;
		this.minSalary = minSalary;
		this.maxSalary = maxSalary;
		this.applicationStatus = status;
		this.jobDescription = jobDescription;
		this.noOfOpenings = noOfOpenings;
		this.contractType = contractType;
		this.contractPeriod	= contractPeriod;
    }

	public int getId() { return id; }
	public void setId(int id) { this.id = id; }

	public int getMinSalary() { return minSalary; }
	public void setMinSalary(int minSalary) { this.minSalary = minSalary; }

	public int getMaxSalary() { return maxSalary; }
	public void setMaxSalary(int maxSalary) { this.maxSalary = maxSalary; }

	public ApplicantStatus getApplicationStatus() { return applicationStatus; }
	public void setApplicationStatus(ApplicantStatus applicationStatus) { this.applicationStatus = applicationStatus; }

	public String getJobDescription() { return jobDescription; }
	public void setJobDescription(String jobDescription) { this.jobDescription = jobDescription; }

	public String getNoOfOpenings() { return noOfOpenings; }
	public void setNoOfOpenings(String noOfOpenings) { this.noOfOpenings = noOfOpenings; }

	public String getContractType() { return contractType; }
	public void setContractType(String contractType) { this.contractType = contractType; }

	public int getContractPeriod() { return contractPeriod; }
	public void setContractPeriod(int contractPeriod) { this.contractPeriod = contractPeriod; }
}
