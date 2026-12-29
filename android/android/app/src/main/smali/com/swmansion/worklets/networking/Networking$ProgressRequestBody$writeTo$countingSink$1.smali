.class public final Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;
.super Ltv0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->writeTo(Lsl;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $lastProgressAt:Loc2;

.field final synthetic $sent:Loc2;

.field final synthetic $total:J

.field final synthetic this$0:Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;


# direct methods
.method public constructor <init>(Lsl;Loc2;JLoc2;Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;)V
    .locals 0

    .line 1
    iput-object p2, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$sent:Loc2;

    .line 2
    .line 3
    iput-wide p3, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$total:J

    .line 4
    .line 5
    iput-object p5, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$lastProgressAt:Loc2;

    .line 6
    .line 7
    iput-object p6, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->this$0:Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;

    .line 8
    .line 9
    invoke-direct {p0, p1}, Ltv0;-><init>(Lcn2;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public write(Luk;J)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1, p2, p3}, Ltv0;->write(Luk;J)V

    .line 5
    .line 6
    .line 7
    iget-object p1, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$sent:Loc2;

    .line 8
    .line 9
    iget-wide v0, p1, Loc2;->W:J

    .line 10
    .line 11
    add-long/2addr v0, p2

    .line 12
    iput-wide v0, p1, Loc2;->W:J

    .line 13
    .line 14
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 15
    .line 16
    .line 17
    move-result-wide p1

    .line 18
    iget-object p3, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$sent:Loc2;

    .line 19
    .line 20
    iget-wide v0, p3, Loc2;->W:J

    .line 21
    .line 22
    iget-wide v2, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$total:J

    .line 23
    .line 24
    cmp-long p3, v0, v2

    .line 25
    .line 26
    if-eqz p3, :cond_0

    .line 27
    .line 28
    iget-object p3, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$lastProgressAt:Loc2;

    .line 29
    .line 30
    iget-wide v0, p3, Loc2;->W:J

    .line 31
    .line 32
    sub-long v0, p1, v0

    .line 33
    .line 34
    const-wide/16 v2, 0x32

    .line 35
    .line 36
    cmp-long p3, v0, v2

    .line 37
    .line 38
    if-gez p3, :cond_0

    .line 39
    .line 40
    return-void

    .line 41
    :cond_0
    iget-object p3, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$lastProgressAt:Loc2;

    .line 42
    .line 43
    iput-wide p1, p3, Loc2;->W:J

    .line 44
    .line 45
    iget-object p1, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->this$0:Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;

    .line 46
    .line 47
    invoke-static {p1}, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;->access$getListener$p(Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody;)Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    iget-object p2, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$sent:Loc2;

    .line 52
    .line 53
    iget-wide p2, p2, Loc2;->W:J

    .line 54
    .line 55
    iget-wide v0, p0, Lcom/swmansion/worklets/networking/Networking$ProgressRequestBody$writeTo$countingSink$1;->$total:J

    .line 56
    .line 57
    invoke-virtual {p1, p2, p3, v0, v1}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onUploadProgress(JJ)V

    .line 58
    .line 59
    .line 60
    return-void
.end method
