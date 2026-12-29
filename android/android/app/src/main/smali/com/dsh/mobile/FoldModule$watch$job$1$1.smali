.class final Lcom/dsh/mobile/FoldModule$watch$job$1$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljt0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/FoldModule$watch$job$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "<T:",
        "Ljava/lang/Object;",
        ">",
        "Ljava/lang/Object;",
        "Ljt0;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/FoldModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/FoldModule;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule$watch$job$1$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public bridge synthetic emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 41
    check-cast p1, Lnb3;

    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/FoldModule$watch$job$1$1;->emit(Lnb3;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final emit(Lnb3;Lq60;)Ljava/lang/Object;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lnb3;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    iget-object p2, p0, Lcom/dsh/mobile/FoldModule$watch$job$1$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 2
    .line 3
    iget-object p1, p1, Lnb3;->a:Ljava/util/List;

    .line 4
    .line 5
    invoke-static {p2, p1}, Lcom/dsh/mobile/FoldModule;->access$toArray(Lcom/dsh/mobile/FoldModule;Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$watch$job$1$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 14
    .line 15
    invoke-static {v0}, Lcom/dsh/mobile/FoldModule;->access$getLastPayload$p(Lcom/dsh/mobile/FoldModule;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-nez v0, :cond_0

    .line 24
    .line 25
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$watch$job$1$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 26
    .line 27
    invoke-static {v0, p1}, Lcom/dsh/mobile/FoldModule;->access$emit(Lcom/dsh/mobile/FoldModule;Lcom/facebook/react/bridge/WritableArray;)Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    iget-object p0, p0, Lcom/dsh/mobile/FoldModule$watch$job$1$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 34
    .line 35
    invoke-static {p0, p2}, Lcom/dsh/mobile/FoldModule;->access$setLastPayload$p(Lcom/dsh/mobile/FoldModule;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 39
    .line 40
    return-object p0
.end method
