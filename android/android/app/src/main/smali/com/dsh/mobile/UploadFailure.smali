.class public final Lcom/dsh/mobile/UploadFailure;
.super Ljava/lang/Exception;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final code:Ljava/lang/String;

.field private final received:Ljava/lang/Long;

.field private final restartable:Z

.field private final retryable:Z


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    invoke-direct {p0, p2}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 22
    iput-object p1, p0, Lcom/dsh/mobile/UploadFailure;->code:Ljava/lang/String;

    .line 23
    iput-boolean p3, p0, Lcom/dsh/mobile/UploadFailure;->retryable:Z

    .line 24
    iput-boolean p4, p0, Lcom/dsh/mobile/UploadFailure;->restartable:Z

    .line 25
    iput-object p5, p0, Lcom/dsh/mobile/UploadFailure;->received:Ljava/lang/Long;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 6

    .line 1
    and-int/lit8 p7, p6, 0x8

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    move v4, p4

    .line 7
    and-int/lit8 p6, p6, 0x10

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    const/4 p5, 0x0

    .line 12
    :cond_1
    move-object v0, p0

    .line 13
    move-object v1, p1

    .line 14
    move-object v2, p2

    .line 15
    move v3, p3

    .line 16
    move-object v5, p5

    .line 17
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/UploadFailure;-><init>(Ljava/lang/String;Ljava/lang/String;ZZLjava/lang/Long;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final getCode()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadFailure;->code:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReceived()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadFailure;->received:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRestartable()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadFailure;->restartable:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getRetryable()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadFailure;->retryable:Z

    .line 2
    .line 3
    return p0
.end method
