.class final Lio/ratex/RaTeXEngine$parse$2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lio/ratex/RaTeXEngine;->parse(Ljava/lang/String;ZILq60;)Ljava/lang/Object;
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
    c = "io.ratex.RaTeXEngine$parse$2"
    f = "RaTeXEngine.kt"
    l = {}
    m = "invokeSuspend"
.end annotation


# instance fields
.field final synthetic $color:I

.field final synthetic $displayMode:Z

.field final synthetic $latex:Ljava/lang/String;

.field label:I


# direct methods
.method public constructor <init>(Ljava/lang/String;ZILq60;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "ZI",
            "Lq60;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lio/ratex/RaTeXEngine$parse$2;->$latex:Ljava/lang/String;

    .line 2
    .line 3
    iput-boolean p2, p0, Lio/ratex/RaTeXEngine$parse$2;->$displayMode:Z

    .line 4
    .line 5
    iput p3, p0, Lio/ratex/RaTeXEngine$parse$2;->$color:I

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
    new-instance p1, Lio/ratex/RaTeXEngine$parse$2;

    .line 2
    .line 3
    iget-object v0, p0, Lio/ratex/RaTeXEngine$parse$2;->$latex:Ljava/lang/String;

    .line 4
    .line 5
    iget-boolean v1, p0, Lio/ratex/RaTeXEngine$parse$2;->$displayMode:Z

    .line 6
    .line 7
    iget p0, p0, Lio/ratex/RaTeXEngine$parse$2;->$color:I

    .line 8
    .line 9
    invoke-direct {p1, v0, v1, p0, p2}, Lio/ratex/RaTeXEngine$parse$2;-><init>(Ljava/lang/String;ZILq60;)V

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

    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXEngine$parse$2;->invoke(Lp70;Lq60;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXEngine$parse$2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    check-cast p0, Lio/ratex/RaTeXEngine$parse$2;

    .line 6
    .line 7
    sget-object p1, Ln13;->a:Ln13;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lio/ratex/RaTeXEngine$parse$2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget v0, p0, Lio/ratex/RaTeXEngine$parse$2;->label:I

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    sget-object p1, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 9
    .line 10
    iget-object v0, p0, Lio/ratex/RaTeXEngine$parse$2;->$latex:Ljava/lang/String;

    .line 11
    .line 12
    iget-boolean v1, p0, Lio/ratex/RaTeXEngine$parse$2;->$displayMode:Z

    .line 13
    .line 14
    iget p0, p0, Lio/ratex/RaTeXEngine$parse$2;->$color:I

    .line 15
    .line 16
    invoke-virtual {p1, v0, v1, p0}, Lio/ratex/RaTeXEngine;->parseBlocking(Ljava/lang/String;ZI)Lio/ratex/DisplayList;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 22
    .line 23
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const/4 p0, 0x0

    .line 27
    return-object p0
.end method
