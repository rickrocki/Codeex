.class public final Lio/ratex/PathCommand$Close;
.super Lio/ratex/PathCommand;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Close"
.end annotation


# static fields
.field private static final synthetic $cachedSerializer$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field

.field public static final INSTANCE:Lio/ratex/PathCommand$Close;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/PathCommand$Close;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/PathCommand$Close;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/PathCommand$Close;->INSTANCE:Lio/ratex/PathCommand$Close;

    .line 7
    .line 8
    sget-object v0, Llk1;->X:Llk1;

    .line 9
    .line 10
    sget-object v1, Lio/ratex/PathCommand$Close$1;->INSTANCE:Lio/ratex/PathCommand$Close$1;

    .line 11
    .line 12
    invoke-static {v0, v1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sput-object v0, Lio/ratex/PathCommand$Close;->$cachedSerializer$delegate:Lkotlin/Lazy;

    .line 17
    .line 18
    return-void
.end method

.method private constructor <init>()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, v0}, Lio/ratex/PathCommand;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private final synthetic get$cachedSerializer()Lrj1;
    .locals 0

    .line 1
    sget-object p0, Lio/ratex/PathCommand$Close;->$cachedSerializer$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lrj1;

    .line 8
    .line 9
    return-object p0
.end method


# virtual methods
.method public equals(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of p0, p1, Lio/ratex/PathCommand$Close;

    .line 6
    .line 7
    if-nez p0, :cond_1

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_1
    return v0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    const p0, 0x4f32e792    # 3.00152064E9f

    .line 2
    .line 3
    .line 4
    return p0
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
    invoke-direct {p0}, Lio/ratex/PathCommand$Close;->get$cachedSerializer()Lrj1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public toString()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "Close"

    .line 2
    .line 3
    return-object p0
.end method
