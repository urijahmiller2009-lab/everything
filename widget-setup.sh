#!/bin/bash
# Put the latest page online, rebuild the Mac app (it now feeds the widget), and install the widget.
set -e
cd "$(dirname "$0")"
bash update.sh || true
bash build-mac.sh
bash install-widget.sh
