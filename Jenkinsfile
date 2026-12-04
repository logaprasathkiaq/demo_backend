pipeline {
    agent any

    stages {

        stage('Git Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/USERNAME/backend-demo.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test Application') {
            steps {
                sh 'node --check app.js'
            }
        }

        stage('Build') {
            steps {
                sh 'npm start &'
                sh 'sleep 5'
                sh 'curl http://localhost:3000'
                sh 'pkill -f "node app.js" || true'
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
