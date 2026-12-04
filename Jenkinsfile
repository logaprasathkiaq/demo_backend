pipeline {
    agent any

    stages {

        stage('Git Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/logaprasathkiaq/demo_backend.git'
            }
        }

        stage('Deploy Backend Application') {
            steps {
                sh '''
                    npm install
                    pm2 delete backend-demo || true
                    pm2 start app.js --name backend-demo
                    pm2 save
                '''
            }
        }
    }

    post {
        success {
            echo 'Backend Application Tested Successfully!'
        }

        failure {
            echo 'Backend Application Failed!'
        }
    }
}
