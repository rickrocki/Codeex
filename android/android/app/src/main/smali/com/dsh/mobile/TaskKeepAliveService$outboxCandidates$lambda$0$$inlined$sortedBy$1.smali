.class public final Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Comparator;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/TaskKeepAliveService;->outboxCandidates(Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)Ljava/util/List;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Ljava/lang/Object;",
        ">",
        "Ljava/lang/Object;",
        "Ljava/util/Comparator;"
    }
.end annotation


# instance fields
.field final synthetic $scope$inlined:Ljava/lang/String;

.field final synthetic this$0:Lcom/dsh/mobile/TaskKeepAliveService;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;->$scope$inlined:Ljava/lang/String;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final compare(Ljava/lang/Object;Ljava/lang/Object;)I
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(TT;TT;)I"
        }
    .end annotation

    .line 1
    check-cast p1, Ljava/lang/String;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 4
    .line 5
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getOutboxPreferred$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/HashMap;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;->$scope$inlined:Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    xor-int/lit8 p1, p1, 0x1

    .line 20
    .line 21
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    check-cast p2, Ljava/lang/String;

    .line 26
    .line 27
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 28
    .line 29
    invoke-static {v0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$getOutboxPreferred$p(Lcom/dsh/mobile/TaskKeepAliveService;)Ljava/util/HashMap;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$outboxCandidates$lambda$0$$inlined$sortedBy$1;->$scope$inlined:Ljava/lang/String;

    .line 34
    .line 35
    invoke-virtual {v0, p0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-static {p0, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    xor-int/lit8 p0, p0, 0x1

    .line 44
    .line 45
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-interface {p1, p0}, Ljava/lang/Comparable;->compareTo(Ljava/lang/Object;)I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    return p0
.end method
