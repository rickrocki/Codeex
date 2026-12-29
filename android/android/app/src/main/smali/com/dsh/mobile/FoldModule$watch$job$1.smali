.class final Lcom/dsh/mobile/FoldModule$watch$job$1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/FoldModule;->watch()V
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
    c = "com.dsh.mobile.FoldModule$watch$job$1"
    f = "FoldModule.kt"
    l = {
        0x77
    }
    m = "invokeSuspend"
    v = 0x2
.end annotation


# instance fields
.field final synthetic $activity:Landroid/app/Activity;

.field label:I

.field final synthetic this$0:Lcom/dsh/mobile/FoldModule;


# direct methods
.method public constructor <init>(Landroid/app/Activity;Lcom/dsh/mobile/FoldModule;Lq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/app/Activity;",
            "Lcom/dsh/mobile/FoldModule;",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->$activity:Landroid/app/Activity;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1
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
    new-instance p1, Lcom/dsh/mobile/FoldModule$watch$job$1;

    .line 2
    .line 3
    iget-object v0, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->$activity:Landroid/app/Activity;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 6
    .line 7
    invoke-direct {p1, v0, p0, p2}, Lcom/dsh/mobile/FoldModule$watch$job$1;-><init>(Landroid/app/Activity;Lcom/dsh/mobile/FoldModule;Lq60;)V

    .line 8
    .line 9
    .line 10
    return-object p1
.end method

.method public bridge synthetic invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 14
    check-cast p1, Lp70;

    check-cast p2, Lq60;

    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/FoldModule$watch$job$1;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/FoldModule$watch$job$1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lcom/dsh/mobile/FoldModule$watch$job$1;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/FoldModule$watch$job$1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget p1, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->label:I

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    if-eq p1, v0, :cond_1

    .line 10
    .line 11
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 12
    .line 13
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    const/4 p0, 0x0

    .line 17
    return-object p0

    .line 18
    :cond_0
    sget-object p1, Lba3;->V:Laa3;

    .line 19
    .line 20
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->$activity:Landroid/app/Activity;

    .line 21
    .line 22
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-static {v1}, Laa3;->a(Landroid/content/Context;)Lby2;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    iget-object v1, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->$activity:Landroid/app/Activity;

    .line 30
    .line 31
    invoke-virtual {p1, v1}, Lby2;->d(Landroid/app/Activity;)Lit0;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    new-instance v1, Lcom/dsh/mobile/FoldModule$watch$job$1$1;

    .line 36
    .line 37
    iget-object v2, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->this$0:Lcom/dsh/mobile/FoldModule;

    .line 38
    .line 39
    invoke-direct {v1, v2}, Lcom/dsh/mobile/FoldModule$watch$job$1$1;-><init>(Lcom/dsh/mobile/FoldModule;)V

    .line 40
    .line 41
    .line 42
    iput v0, p0, Lcom/dsh/mobile/FoldModule$watch$job$1;->label:I

    .line 43
    .line 44
    invoke-interface {p1, v1, p0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    sget-object p1, Lq70;->W:Lq70;

    .line 49
    .line 50
    if-ne p0, p1, :cond_1

    .line 51
    .line 52
    return-object p1

    .line 53
    :cond_1
    sget-object p0, Ln13;->a:Ln13;

    .line 54
    .line 55
    return-object p0
.end method
