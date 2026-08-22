FROM eclipse-temurin:8-jre-alpine
ADD target/notification-service.jar notification-service.jar
EXPOSE 8085
ENTRYPOINT ["java", "-jar", "/notification-service.jar"]
