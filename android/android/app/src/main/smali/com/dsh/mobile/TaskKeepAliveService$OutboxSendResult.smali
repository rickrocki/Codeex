.class abstract Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x40a
    name = "OutboxSendResult"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Accepted;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Rejected;,
        Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult$Transport;
    }
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/TaskKeepAliveService$OutboxSendResult;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method
