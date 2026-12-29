.class public final Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/jstasks/HeadlessJsTaskRetryPolicy;


# instance fields
.field private final delay:I

.field private final delayBetweenAttemptsInMs:I

.field private final retryAttempts:I


# direct methods
.method public constructor <init>(II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->retryAttempts:I

    .line 5
    .line 6
    iput p2, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->delayBetweenAttemptsInMs:I

    .line 7
    .line 8
    iput p2, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->delay:I

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public canRetry()Z
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->retryAttempts:I

    .line 2
    .line 3
    if-lez p0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x1

    .line 6
    return p0

    .line 7
    :cond_0
    const/4 p0, 0x0

    .line 8
    return p0
.end method

.method public copy()Lcom/facebook/react/jstasks/HeadlessJsTaskRetryPolicy;
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->retryAttempts:I

    .line 4
    .line 5
    iget p0, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->delayBetweenAttemptsInMs:I

    .line 6
    .line 7
    invoke-direct {v0, v1, p0}, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;-><init>(II)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method

.method public getDelay()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->delay:I

    .line 2
    .line 3
    return p0
.end method

.method public update()Lcom/facebook/react/jstasks/HeadlessJsTaskRetryPolicy;
    .locals 2

    .line 1
    iget v0, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->retryAttempts:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, -0x1

    .line 4
    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    new-instance v1, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;

    .line 8
    .line 9
    iget p0, p0, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;->delayBetweenAttemptsInMs:I

    .line 10
    .line 11
    invoke-direct {v1, v0, p0}, Lcom/facebook/react/jstasks/LinearCountingRetryPolicy;-><init>(II)V

    .line 12
    .line 13
    .line 14
    return-object v1

    .line 15
    :cond_0
    sget-object p0, Lcom/facebook/react/jstasks/NoRetryPolicy;->INSTANCE:Lcom/facebook/react/jstasks/NoRetryPolicy;

    .line 16
    .line 17
    return-object p0
.end method
