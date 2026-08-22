package tn.esprit.leave.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {

    private boolean success;
    private String code;
    private String message;
    private T leave;
    private T balances;
    private T leaves;
    private T data;

    public ApiResponse() {}

    public static <T> ApiResponse<T> success(String message, T data) {
        ApiResponse<T> response = new ApiResponse<>();
        response.setSuccess(true);
        response.setMessage(message);
        response.setData(data);
        return response;
    }

    public static <T> ApiResponse<T> successLeave(String message, T leave) {
        ApiResponse<T> response = new ApiResponse<>();
        response.setSuccess(true);
        response.setMessage(message);
        response.setLeave(leave);
        response.setData(leave);
        return response;
    }

    public static <T> ApiResponse<T> successBalances(String message, T balances) {
        ApiResponse<T> response = new ApiResponse<>();
        response.setSuccess(true);
        response.setMessage(message);
        response.setBalances(balances);
        response.setData(balances);
        return response;
    }

    public static <T> ApiResponse<T> successLeaves(String message, T leaves) {
        ApiResponse<T> response = new ApiResponse<>();
        response.setSuccess(true);
        response.setMessage(message);
        response.setLeaves(leaves);
        response.setData(leaves);
        return response;
    }

    public static <T> ApiResponse<T> error(String code, String message) {
        ApiResponse<T> response = new ApiResponse<>();
        response.setSuccess(false);
        response.setCode(code);
        response.setMessage(message);
        return response;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public T getLeave() {
        return leave;
    }

    public void setLeave(T leave) {
        this.leave = leave;
    }

    public T getBalances() {
        return balances;
    }

    public void setBalances(T balances) {
        this.balances = balances;
    }

    public T getLeaves() {
        return leaves;
    }

    public void setLeaves(T leaves) {
        this.leaves = leaves;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
}
