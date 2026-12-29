.class public final synthetic Ltv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:J

.field public final synthetic X:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic Y:Lkotlin/jvm/functions/Function1;


# direct methods
.method public synthetic constructor <init>(JLcom/dsh/mobile/TaskKeepAliveService;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Ltv2;->W:J

    .line 5
    .line 6
    iput-object p3, p0, Ltv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 7
    .line 8
    iput-object p4, p0, Ltv2;->Y:Lkotlin/jvm/functions/Function1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Ltv2;->Y:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    check-cast p1, Ljava/lang/String;

    .line 4
    .line 5
    iget-wide v1, p0, Ltv2;->W:J

    .line 6
    .line 7
    iget-object p0, p0, Ltv2;->X:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 8
    .line 9
    invoke-static {v1, v2, p0, v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService;->n(JLcom/dsh/mobile/TaskKeepAliveService;Lkotlin/jvm/functions/Function1;Ljava/lang/String;)Ln13;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method
