.class final Lio/ratex/DisplayListKt$ratexJson$1;
.super Ldk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/DisplayListKt;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ldk1;",
        "Lkotlin/jvm/functions/Function1;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/DisplayListKt$ratexJson$1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lio/ratex/DisplayListKt$ratexJson$1;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/DisplayListKt$ratexJson$1;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/DisplayListKt$ratexJson$1;->INSTANCE:Lio/ratex/DisplayListKt$ratexJson$1;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Ldk1;-><init>(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 12
    check-cast p1, Lwh1;

    invoke-virtual {p0, p1}, Lio/ratex/DisplayListKt$ratexJson$1;->invoke(Lwh1;)V

    sget-object p0, Ln13;->a:Ln13;

    return-object p0
.end method

.method public final invoke(Lwh1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    iput-boolean p0, p1, Lwh1;->a:Z

    .line 6
    .line 7
    const-string p0, "type"

    .line 8
    .line 9
    iput-object p0, p1, Lwh1;->b:Ljava/lang/String;

    .line 10
    .line 11
    return-void
.end method
