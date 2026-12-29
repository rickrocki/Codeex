.class final Lcom/dsh/mobile/FoldModule$getFolds$2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/FoldModule;->getFolds(Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lht2;",
        "Lkotlin/jvm/functions/Function2;"
    }
.end annotation

.annotation runtime Lua0;
    c = "com.dsh.mobile.FoldModule$getFolds$2"
    f = "FoldModule.kt"
    l = {
        0x5f
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $activity:Landroid/app/Activity;

.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field label:I

.field final synthetic this$0:Lcom/dsh/mobile/FoldModule;


# direct methods
.method public constructor <init>(Landroid/app/Activity;Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/FoldModule;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/app/Activity;",
            "Lcom/facebook/react/bridge/Promise;",
            "Lcom/dsh/mobile/FoldModule;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$activity:Landroid/app/Activity;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/Object;",
            "Lq60;",
            ")",
            "Lq60;"
        }
    .end annotation

    .line 1
    new-instance p1, Lcom/dsh/mobile/FoldModule$getFolds$2;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$activity:Landroid/app/Activity;

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 8
    .line 9
    invoke-direct {p1, v0, v1, p0, p2}, Lcom/dsh/mobile/FoldModule$getFolds$2;-><init>(Landroid/app/Activity;Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/FoldModule;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/FoldModule$getFolds$2;->invoke(Lp70;Lq60;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public final invoke(Lp70;Lq60;)Ljava/lang/Object;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp70;",
            "Lq60;",
            ")",
            "Ljava/lang/Object;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/FoldModule$getFolds$2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/dsh/mobile/FoldModule$getFolds$2;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/FoldModule$getFolds$2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget v0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->label:I

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-eqz v0, :cond_1

    .line 5
    .line 6
    if-ne v0, v1, :cond_0

    .line 7
    .line 8
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 13
    .line 14
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0

    .line 19
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    :try_start_1
    sget-object p1, Lba3;->V:Laa3;

    .line 23
    .line 24
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$activity:Landroid/app/Activity;

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-static {v0}, Laa3;->a(Landroid/content/Context;)Lby2;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$activity:Landroid/app/Activity;

    .line 34
    .line 35
    invoke-virtual {p1, v0}, Lby2;->d(Landroid/app/Activity;)Lit0;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    iput v1, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->label:I

    .line 40
    .line 41
    invoke-static {p1, p0}, Ld14;->a(Lit0;Ls60;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object p1
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 45
    sget-object v0, Lq70;->W:Lq70;

    .line 46
    .line 47
    if-ne p1, v0, :cond_2

    .line 48
    .line 49
    return-object v0

    .line 50
    :cond_2
    :goto_0
    :try_start_2
    check-cast p1, Lnb3;

    .line 51
    .line 52
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 53
    .line 54
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 55
    .line 56
    iget-object p1, p1, Lnb3;->a:Ljava/util/List;

    .line 57
    .line 58
    invoke-static {v1, p1}, Lcom/dsh/mobile/FoldModule;->access$toArray(Lcom/dsh/mobile/FoldModule;Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-interface {v0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 63
    .line 64
    .line 65
    goto :goto_1

    .line 66
    :catch_0
    move-exception p1

    .line 67
    iget-object p0, p0, Lcom/dsh/mobile/FoldModule$getFolds$2;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 68
    .line 69
    const-string v0, "E_FOLD"

    .line 70
    .line 71
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    invoke-interface {p0, v0, v1, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 76
    .line 77
    .line 78
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 79
    .line 80
    return-object p0
.end method
