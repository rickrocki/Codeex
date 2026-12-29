.class public final Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/devsupport/interfaces/RedBoxHandler$ReportCompletedListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/devsupport/RedBoxContentView;-><init>(Landroid/content/Context;Lcom/facebook/react/devsupport/interfaces/DevSupportManager;Lcom/facebook/react/devsupport/interfaces/RedBoxHandler;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/facebook/react/devsupport/RedBoxContentView;


# direct methods
.method public constructor <init>(Lcom/facebook/react/devsupport/RedBoxContentView;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onReportError(Landroid/text/SpannedString;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-static {v0, v1}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$setReporting$p(Lcom/facebook/react/devsupport/RedBoxContentView;Z)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$getReportButton$p(Lcom/facebook/react/devsupport/RedBoxContentView;)Landroid/widget/Button;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x0

    .line 14
    if-eqz v0, :cond_2

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    invoke-virtual {v0, v2}, Landroid/view/View;->setEnabled(Z)V

    .line 18
    .line 19
    .line 20
    iget-object v0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 21
    .line 22
    invoke-static {v0}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$getLoadingIndicator$p(Lcom/facebook/react/devsupport/RedBoxContentView;)Landroid/widget/ProgressBar;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    const/16 v2, 0x8

    .line 29
    .line 30
    invoke-virtual {v0, v2}, Landroid/view/View;->setVisibility(I)V

    .line 31
    .line 32
    .line 33
    iget-object p0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 34
    .line 35
    invoke-static {p0}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$getReportTextView$p(Lcom/facebook/react/devsupport/RedBoxContentView;)Landroid/widget/TextView;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    if-eqz p0, :cond_0

    .line 40
    .line 41
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_0
    const-string p0, "reportTextView"

    .line 46
    .line 47
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    throw v1

    .line 51
    :cond_1
    const-string p0, "loadingIndicator"

    .line 52
    .line 53
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    throw v1

    .line 57
    :cond_2
    const-string p0, "reportButton"

    .line 58
    .line 59
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    throw v1
.end method

.method public onReportSuccess(Landroid/text/SpannedString;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-static {v0, v1}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$setReporting$p(Lcom/facebook/react/devsupport/RedBoxContentView;Z)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 8
    .line 9
    invoke-static {v0}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$getReportButton$p(Lcom/facebook/react/devsupport/RedBoxContentView;)Landroid/widget/Button;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x0

    .line 14
    if-eqz v0, :cond_2

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    invoke-virtual {v0, v2}, Landroid/view/View;->setEnabled(Z)V

    .line 18
    .line 19
    .line 20
    iget-object v0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 21
    .line 22
    invoke-static {v0}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$getLoadingIndicator$p(Lcom/facebook/react/devsupport/RedBoxContentView;)Landroid/widget/ProgressBar;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    if-eqz v0, :cond_1

    .line 27
    .line 28
    const/16 v2, 0x8

    .line 29
    .line 30
    invoke-virtual {v0, v2}, Landroid/view/View;->setVisibility(I)V

    .line 31
    .line 32
    .line 33
    iget-object p0, p0, Lcom/facebook/react/devsupport/RedBoxContentView$reportCompletedListener$1;->this$0:Lcom/facebook/react/devsupport/RedBoxContentView;

    .line 34
    .line 35
    invoke-static {p0}, Lcom/facebook/react/devsupport/RedBoxContentView;->access$getReportTextView$p(Lcom/facebook/react/devsupport/RedBoxContentView;)Landroid/widget/TextView;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    if-eqz p0, :cond_0

    .line 40
    .line 41
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :cond_0
    const-string p0, "reportTextView"

    .line 46
    .line 47
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    throw v1

    .line 51
    :cond_1
    const-string p0, "loadingIndicator"

    .line 52
    .line 53
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    throw v1

    .line 57
    :cond_2
    const-string p0, "reportButton"

    .line 58
    .line 59
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    throw v1
.end method
