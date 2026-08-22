package pl.piomin.microservices.position.model;

import java.io.Serializable;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "departments")
public final class Department implements Serializable {
	
	private static final long serialVersionUID = 1L;
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private Integer departmentId;
	
	@Column(name = "dname", length = 100)
	private String dname;
	
	@Column(name = "loc", length = 100)
	private String loc;

	public Department() {}

	public Department(Integer departmentId, String dname, String loc) {
		this.departmentId = departmentId;
		this.dname = dname;
		this.loc = loc;
	}

	public Integer getDepartmentId() { return departmentId; }
	public void setDepartmentId(Integer departmentId) { this.departmentId = departmentId; }

	public String getDname() { return dname; }
	public void setDname(String dname) { this.dname = dname; }

	public String getLoc() { return loc; }
	public void setLoc(String loc) { this.loc = loc; }
}