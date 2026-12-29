.class public abstract Lio/ratex/PathCommand;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/PathCommand$Close;,
        Lio/ratex/PathCommand$Companion;,
        Lio/ratex/PathCommand$CubicTo;,
        Lio/ratex/PathCommand$LineTo;,
        Lio/ratex/PathCommand$MoveTo;,
        Lio/ratex/PathCommand$QuadTo;
    }
.end annotation


# static fields
.field private static final $cachedSerializer$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field public static final Companion:Lio/ratex/PathCommand$Companion;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/PathCommand$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/PathCommand$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/PathCommand;->Companion:Lio/ratex/PathCommand$Companion;

    .line 8
    .line 9
    sget-object v0, Llk1;->X:Llk1;

    .line 10
    .line 11
    sget-object v1, Lio/ratex/PathCommand$Companion$1;->INSTANCE:Lio/ratex/PathCommand$Companion$1;

    .line 12
    .line 13
    invoke-static {v0, v1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    sput-object v0, Lio/ratex/PathCommand;->$cachedSerializer$delegate:Lkotlin/Lazy;

    .line 18
    .line 19
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(ILek2;)V
    .locals 0

    .line 6
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lio/ratex/PathCommand;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$get$cachedSerializer$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lio/ratex/PathCommand;->$cachedSerializer$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic write$Self(Lio/ratex/PathCommand;Lr40;Lak2;)V
    .locals 0

    .line 1
    return-void
.end method
