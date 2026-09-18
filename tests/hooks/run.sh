#!/bin/bash
set -eu
exec npm test -- tests/hooks --maxWorkers=2 --minWorkers=1
