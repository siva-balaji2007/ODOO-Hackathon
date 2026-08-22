package tn.esprit.intelligence.service;

import java.util.List;
import tn.esprit.intelligence.dto.PayrollVarianceDto;

public interface PayrollClient {

    List<PayrollVarianceDto> getPayrollVariances();

    boolean isAvailable();
}
