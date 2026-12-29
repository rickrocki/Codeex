.class public final Lio/ratex/RaTeXColor$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/RaTeXColor;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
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
    invoke-direct {p0}, Lio/ratex/RaTeXColor$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final getBlack()Lio/ratex/RaTeXColor;
    .locals 0

    .line 1
    invoke-static {}, Lio/ratex/RaTeXColor;->access$getBlack$cp()Lio/ratex/RaTeXColor;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final serializer()Lrj1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lrj1;"
        }
    .end annotation

    .line 1
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 2
    .line 3
    return-object p0
.end method
