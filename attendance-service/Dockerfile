FROM eclipse-temurin:8-jre-alpine
ADD target/attendance-service.jar attendance-service.jar
EXPOSE 8083
ENTRYPOINT ["java", "-jar", "/attendance-service.jar"]
